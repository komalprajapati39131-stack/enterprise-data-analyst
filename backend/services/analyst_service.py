from services.data_service import load_sales_data


def ask_data(question: str):
    df = load_sales_data()

    question_lower = question.lower()

    # Total revenue
    if "total revenue" in question_lower:
        total = df["revenue"].sum()
        return f"Total revenue is ₹{total:,.0f}."

    # Total units
    if "total units" in question_lower or "units sold" in question_lower:
        total = df["units_sold"].sum()
        return f"Total units sold are {int(total):,}."

    # Average revenue
    if "average revenue" in question_lower:
        average = df["revenue"].mean()
        return f"Average revenue is ₹{average:,.0f}."

    # Top product
    if "top product" in question_lower or "best product" in question_lower:
        result = (
            df.groupby("product")["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        product = result.index[0]
        revenue = result.iloc[0]

        return (
            f"{product} is the top product with "
            f"₹{revenue:,.0f} revenue."
        )

    # Top region
    if "top region" in question_lower or "best region" in question_lower:
        result = (
            df.groupby("region")["revenue"]
            .sum()
            .sort_values(ascending=False)
        )

        region = result.index[0]
        revenue = result.iloc[0]

        return (
            f"{region} is the top region with "
            f"₹{revenue:,.0f} revenue."
        )

    # Number of records
    if "records" in question_lower or "rows" in question_lower:
        return f"The dataset contains {len(df):,} records."

    # Columns
    if "columns" in question_lower:
        return (
            "The dataset contains these columns: "
            + ", ".join(df.columns)
        )

    return (
        "I can answer questions about total revenue, "
        "units sold, average revenue, top products, "
        "top regions, records, and dataset columns."
    )