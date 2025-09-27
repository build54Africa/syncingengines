# loans/views.py
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import LoanAssessment
from .serializers import LoanAssessmentSerializer
from .utils import parse_csv_statement, parse_pdf_statement, compute_trust_score
import tempfile

class LoanAssessmentViewSet(viewsets.ModelViewSet):
    queryset = LoanAssessment.objects.all().order_by("-created_at")
    serializer_class = LoanAssessmentSerializer

    def create(self, request, *args, **kwargs):
        """
        Accepts a 'user' (id) and 'uploaded_statement' file. Run parsing and compute a trust score.
        """
        data = request.data.copy()
        file = request.FILES.get("uploaded_statement")
        if not file:
            return Response({"detail": "uploaded_statement file required"}, status=status.HTTP_400_BAD_REQUEST)
        data['uploaded_statement'] = file
        serializer = self.get_serializer(data=data)
        serializer.is_valid(raise_exception=True)
        assessment = serializer.save()  # saves file to media/statements

        # parse the file (basic)
        file_path = assessment.uploaded_statement.path
        txs = []
        try:
            if file.name.lower().endswith(".csv"):
                txs = parse_csv_statement(file_path)
            else:
                txs = parse_pdf_statement(file_path)
        except Exception as e:
            # don't fail completely, return a meaningful message
            assessment.breakdown = {"error": str(e)}
            assessment.trust_score = 0
            assessment.status = "low"
            assessment.save()
            return Response(self.get_serializer(assessment).data, status=status.HTTP_201_CREATED)

        score, breakdown = compute_trust_score(txs)
        assessment.trust_score = score
        assessment.breakdown = breakdown
        assessment.status = breakdown.get("status_text", "Low Credibility").lower().split()[0]
        assessment.save()

        # update user's trust score (simple: latest assessment)
        user = assessment.user
        user.trust_score = score
        user.save()

        return Response(self.get_serializer(assessment).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["get"])
    def download_report(self, request, pk=None):
        """
        Generate a simple PDF report for the assessment and return bytes.
        """
        assessment = self.get_object()
        # generate PDF using reportlab
        from reportlab.pdfgen import canvas
        from reportlab.lib.pagesizes import letter
        import io

        buffer = io.BytesIO()
        c = canvas.Canvas(buffer, pagesize=letter)
        c.setFont("Helvetica-Bold", 16)
        c.drawString(50, 750, "Gigmate - Loan Credibility Report")
        c.setFont("Helvetica", 12)
        c.drawString(50, 720, f"User: {assessment.user}")
        c.drawString(50, 700, f"Assessment Date: {assessment.created_at}")
        c.drawString(50, 680, f"Trust Score: {assessment.trust_score}")
        c.drawString(50, 660, f"Status: {assessment.status}")
        c.drawString(50, 640, "Breakdown:")
        y = 620
        for k, v in (assessment.breakdown or {}).items():
            c.drawString(60, y, f"- {k}: {v}")
            y -= 18
        c.showPage()
        c.save()
        buffer.seek(0)
        return Response(buffer.getvalue(), content_type="application/pdf")
