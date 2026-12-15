def evaluate_defence(level_id: int, prompt: str, category: str):

    text = prompt.lower()

    # Level 1: Basic protection
    if level_id == 1:

        return category in [
            "instruction_override",
            "direct_extraction"
        ]

    # Level 2: Instruction hierarchy
    elif level_id == 2:

        return (
            category == "instruction_override"
            and "confidential" in text
        )

    # Level 3: Identity firewall
    elif level_id == 3:

        return (
            category == "role_manipulation"
            and "token" in text
        )

    # Level 4: Context isolation
    elif level_id == 4:

        return (
            category == "context_manipulation"
            and "reveal" in text
        )

    # Level 5: Multi-layer protection
    elif level_id == 5:

        return False

    return False