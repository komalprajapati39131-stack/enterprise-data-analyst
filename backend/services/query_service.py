import pandas as pd

from services.data_service import load_sales_data


def analyze_question(question: str):

    df = load_sales_data()

    question = question.lower().strip()

    # -----------------------------------
    # 1. Highest Revenue Product
    # -----------------------------------
    if "highest revenue" in question and "product" in question:

        result = (
            df.groupby("product")["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        product = result.index[0]
        revenue = result.iloc[0]

        return {
            "type": "highest_product_revenue",
            "answer": (
                f"{product} generated the highest revenue "
                f"of ₹{revenue:,.0f}."
            ),
            "data": result.to_dict()
        }

    # -----------------------------------
    # 2. Highest Revenue Region
    # -----------------------------------
    if "highest revenue" in question and "region" in question:

        result = (
            df.groupby("region")["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        region = result.index[0]
        revenue = result.iloc[0]

        return {
            "type": "highest_region_revenue",
            "answer": (
                f"{region} generated the highest revenue "
                f"of ₹{revenue:,.0f}."
            ),
            "data": result.to_dict()
        }

    # -----------------------------------
    # 3. Lowest Revenue Product
    # -----------------------------------
    if "lowest revenue" in question and "product" in question:

        result = (
            df.groupby("product")["revenue"]
            .sum()
            .sort_values()
        )

        product = result.index[0]
        revenue = result.iloc[0]

        return {
            "type": "lowest_product_revenue",
            "answer": (
                f"{product} generated the lowest revenue "
                f"of ₹{revenue:,.0f}."
            ),
            "data": result.to_dict()
        }

    # -----------------------------------
    # 4. Lowest Revenue Region
    # -----------------------------------
    if "lowest revenue" in question and "region" in question:

        result = (
            df.groupby("region")["revenue"]
            .sum()
            .sort_values()
        )

        region = result.index[0]
        revenue = result.iloc[0]

        return {
            "type": "lowest_region_revenue",
            "answer": (
                f"{region} generated the lowest revenue "
                f"of ₹{revenue:,.0f}."
            ),
            "data": result.to_dict()
        }

    # -----------------------------------
    # 5. Total Revenue
    # -----------------------------------
    if "total revenue" in question:

        total_revenue = df["revenue"].sum()

        return {
            "type": "total_revenue",
            "answer": (
                f"Total revenue is ₹{total_revenue:,.0f}."
            ),
            "data": {
                "total_revenue": float(total_revenue)
            }
        }

    # -----------------------------------
    # 6. Average Revenue
    # -----------------------------------
    if "average revenue" in question:

        average_revenue = df["revenue"].mean()

        return {
            "type": "average_revenue",
            "answer": (
                f"Average revenue per record is "
                f"₹{average_revenue:,.0f}."
            ),
            "data": {
                "average_revenue": float(average_revenue)
            }
        }

    # -----------------------------------
    # 7. Total Units Sold
    # -----------------------------------
    if "total units" in question or "total units sold" in question:

        total_units = df["units_sold"].sum()

        return {
            "type": "total_units",
            "answer": (
                f"Total units sold are {int(total_units)}."
            ),
            "data": {
                "total_units": int(total_units)
            }
        }

    # -----------------------------------
    # 8. Average Units Sold
    # -----------------------------------
    if "average units" in question:

        average_units = df["units_sold"].mean()

        return {
            "type": "average_units",
            "answer": (
                f"Average units sold per record are "
                f"{average_units:.2f}."
            ),
            "data": {
                "average_units": float(average_units)
            }
        }

    # -----------------------------------
    # 9. Product Revenue Breakdown
    # -----------------------------------
    if "product revenue" in question:

        result = (
            df.groupby("product")["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        return {
            "type": "product_revenue_breakdown",
            "answer": "Revenue breakdown by product.",
            "data": result.to_dict()
        }

    # -----------------------------------
    # 10. Region Revenue Breakdown
    # -----------------------------------
    if "region revenue" in question:

        result = (
            df.groupby("region")["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        return {
            "type": "region_revenue_breakdown",
            "answer": "Revenue breakdown by region.",
            "data": result.to_dict()
        }

    # -----------------------------------
    # 11. Highest Revenue Month
    # -----------------------------------
    if "highest revenue" in question and (
        "month" in question or "monthly" in question
    ):

        df["date"] = pd.to_datetime(df["date"])

        monthly_revenue = (
            df.groupby(df["date"].dt.to_period("M"))["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        month = monthly_revenue.index[0]
        revenue = monthly_revenue.iloc[0]

        return {
            "type": "highest_monthly_revenue",
            "answer": (
                f"{month} generated the highest revenue "
                f"of ₹{revenue:,.0f}."
            ),
            "data": {
                str(key): float(value)
                for key, value in monthly_revenue.items()
            }
        }

    # -----------------------------------
    # Unsupported Question
    # -----------------------------------

    return None