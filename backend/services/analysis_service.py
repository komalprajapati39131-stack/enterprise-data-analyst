from services.data_service import load_sales_data


def get_analysis():
    df = load_sales_data()

    return {
        "rows": len(df),
        "columns": len(df.columns),
        "column_names": list(df.columns),

        "missing_values": {
            column: int(value)
            for column, value in df.isnull().sum().items()
            if value > 0
        },

        "numeric_columns": list(
            df.select_dtypes(include="number").columns
        ),

        "categorical_columns": list(
            df.select_dtypes(include="object").columns
        ),

        "statistics": df.describe().fillna(0).to_dict()
    }