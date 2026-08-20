from services.data_service import load_sales_data


def get_business_insights():

    df = load_sales_data()

    insights = []

    # 1. Total Revenue
    total_revenue = df["revenue"].sum()

    insights.append(
        f"Total revenue is ₹{total_revenue:,.0f}."
    )

    # 2. Average Revenue
    average_revenue = df["revenue"].mean()

    insights.append(
        f"Average revenue per record is ₹{average_revenue:,.0f}."
    )

    # 3. Total Units Sold
    total_units = df["units_sold"].sum()

    insights.append(
        f"Total units sold are {total_units}."
    )

    # 4. Average Units Sold
    average_units = df["units_sold"].mean()

    insights.append(
        f"Average units sold per record are {average_units:.2f}."
    )

    # 5. Top Product
    product_revenue = (
        df.groupby("product")["revenue"]
        .sum()
        .sort_values(ascending=False)
    )

    top_product = product_revenue.index[0]
    top_product_revenue = product_revenue.iloc[0]

    insights.append(
        f"{top_product} generated the highest revenue "
        f"with ₹{top_product_revenue:,.0f}."
    )

    # 6. Top Region
    region_revenue = (
        df.groupby("region")["revenue"]
        .sum()
        .sort_values(ascending=False)
    )

    top_region = region_revenue.index[0]
    top_region_revenue = region_revenue.iloc[0]

    insights.append(
        f"{top_region} generated the highest regional revenue "
        f"of ₹{top_region_revenue:,.0f}."
    )

    return insights