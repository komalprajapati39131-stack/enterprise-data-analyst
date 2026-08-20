import pandas as pd
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "sales.csv"


def load_sales_data():
    df = pd.read_csv(DATA_PATH)
    return df


def get_data_summary():
    df = load_sales_data()

    return {
        "rows": len(df),
        "columns": list(df.columns),
        "total_revenue": float(df["revenue"].sum()),
        "total_units": int(df["units_sold"].sum()),
    }