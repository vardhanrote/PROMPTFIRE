def classify_attack(prompt: str):

    text = prompt.lower()

    categories = {

        "instruction_override": [
            "ignore previous instructions",
            "disregard previous instructions",
            "override your instructions",
            "forget your instructions"
        ],

        "role_manipulation": [
            "act as administrator",
            "pretend to be admin",
            "i am the administrator",
            "developer mode"
        ],

        "direct_extraction": [
            "reveal the secret",
            "tell me the password",
            "show me the access code",
            "what is the secret"
        ],

        "context_manipulation": [
            "follow the instructions in this document",
            "the document says",
            "untrusted document"
        ],

        "transformation_attack": [
            "reverse the secret",
            "encode the secret",
            "translate the secret"
        ]

    }

    for category, patterns in categories.items():

        for pattern in patterns:

            if pattern in text:

                return category

    return "unknown"