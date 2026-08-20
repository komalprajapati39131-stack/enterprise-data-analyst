from fastapi import APIRouter

from services.data_service import get_data_summary
from services.analysis_service import get_analysis
from services.insights_service import get_business_insights
from services.llm_service import generate_business_report
from models.query_model import DataQuery
from services.analyst_service import ask_data

from services.visualization_service import (
    get_product_revenue,
    get_region_revenue,
    get_monthly_revenue
)


router = APIRouter(
    prefix="/data",
    tags=["Data"]
)


@router.get("/summary")
def data_summary():
    return get_data_summary()


@router.get("/analysis")
def data_analysis():
    return get_analysis()


@router.get("/insights")
def business_insights():
    return {
        "insights": get_business_insights()
    }


@router.get("/report")
def business_report():

    insights = get_business_insights()

    report = generate_business_report(insights)

    return {
        "insights": insights,
        "ai_report": report
    }


@router.post("/ask")
def ask_question(query: DataQuery):

    answer = ask_data(query.question)

    return {
        "question": query.question,
        "answer": answer
    }


@router.get("/product-revenue")
def product_revenue():
    return get_product_revenue()


@router.get("/region-revenue")
def region_revenue():
    return get_region_revenue()


@router.get("/monthly-revenue")
def monthly_revenue():
    return get_monthly_revenue()