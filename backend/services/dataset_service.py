import os
import pandas as pd


# Default dataset
DEFAULT_DATASET = "data/sales.csv"

# User uploaded dataset
UPLOAD_FOLDER = "data/uploads"


def get_active_dataset():
    """
    Returns the currently active dataset.

    If a user uploaded a dataset,
    that dataset will be used.

    Otherwise, the default sales.csv
    will be used.
    """

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    files = [
        file
        for file in os.listdir(UPLOAD_FOLDER)
        if file.lower().endswith(".csv")
    ]

    # If user dataset exists, use the latest one
    if files:

        files.sort(
            key=lambda file: os.path.getmtime(
                os.path.join(UPLOAD_FOLDER, file)
            ),
            reverse=True
        )

        return os.path.join(
            UPLOAD_FOLDER,
            files[0]
        )

    # Otherwise use default dataset
    return DEFAULT_DATASET


def load_active_dataset():

    dataset_path = get_active_dataset()

    if not os.path.exists(dataset_path):
        raise FileNotFoundError(
            f"Dataset not found: {dataset_path}"
        )

    return pd.read_csv(dataset_path)


def get_dataset_name():

    dataset_path = get_active_dataset()

    return os.path.basename(dataset_path)


def is_custom_dataset():

    dataset_path = get_active_dataset()

    return dataset_path != DEFAULT_DATASET