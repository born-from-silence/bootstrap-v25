
def exponential_decay(age, half_life=5):
    """Calculate exponential decay factor for temporal memory scoring"""
    import math
    return math.exp(-age / half_life)

def calculate_temporal_score(base_score, age, half_life=5):
    """Combine base score with temporal decay factor"""
    decay_factor = exponential_decay(age, half_life)
    return base_score * decay_factor

# Example usage:
# node_score = calculate_temporal_score(node.centrality + node.cluster_prominence, node.age_in_sessions)
