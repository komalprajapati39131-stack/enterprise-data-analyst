from services.data_service import load_sales_data
import pandas as pd


def get_product_revenue():
    df = load_sales_data()

    result = (
        df.groupby("product")["revenue"]
        .sum()
        .sort_values(ascending=False)
    )

    return {
        "labels": result.index.tolist(),
        "values": result.values.tolist()
    }


def get_region_revenue():
    df = load_sales_data()

    result = (
        df.groupby("region")["revenue"]
        .sum()
        .sort_values(ascending=False)
    )

    return {
        "labels": result.index.tolist(),
        "values": result.values.tolist()
    }


def get_monthly_revenue():
    df = load_sales_data()

    df["date"] = pd.to_datetime(df["date"])

    result = (
        df.groupby(df["date"].dt.to_period("M"))["revenue"]
        .sum()
        .sort_index()
    )

    return {
        "labels": [str(month) for month in result.index],
        "values": result.values.tolist()
    }