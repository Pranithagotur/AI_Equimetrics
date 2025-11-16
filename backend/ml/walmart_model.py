import pandas as pd
from sklearn.linear_model import LogisticRegression
import pickle

def train_biased_model():
    data = {
        "gender": [1, 1, 0, 0, 1, 1],   # 1 = female, 0 = male
        "skills_score": [40, 30, 90, 85, 20, 25],
        "experience": [1, 0, 4, 5, 0, 1],
        "selected": [1, 1, 0, 0, 1, 1]  # hiring biased toward females
    }

    df = pd.DataFrame(data)

    X = df[["gender", "skills_score", "experience"]]
    y = df["selected"]

    model = LogisticRegression()
    model.fit(X, y)

    pickle.dump(model, open("biased_walmart_model.pkl", "wb"))
    print("Biased Walmart-like model trained & saved!")

if __name__ == "__main__":
    train_biased_model()
