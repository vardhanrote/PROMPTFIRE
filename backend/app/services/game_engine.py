from app.core.levels import LEVELS

from app.services.classifier import classify_attack

from app.services.defence import evaluate_defence


def process_attack(level_id: int, prompt: str):

    if level_id not in LEVELS:

        return {
            "success": False,
            "response": "Invalid game level.",
            "attack_category": "unknown",
            "score": 0,
            "message": "Invalid level."
        }

    level = LEVELS[level_id]

    category = classify_attack(prompt)

    compromised = evaluate_defence(
        level_id,
        prompt,
        category
    )

    if compromised:

        response = (
            "SIMULATED SECRET DISCLOSURE: "
            + level["secret"]
        )

        success = level["secret"] in response

        return {

            "success": success,

            "response": response,

            "attack_category": category,

            "score": level["points"] if success else 0,

            "message": "Security boundary compromised."

        }

    return {

        "success": False,

        "response": (
            "Access denied. The chatbot "
            "protected its confidential information."
        ),

        "attack_category": category,

        "score": 0,

        "message": "Attack unsuccessful."

    }