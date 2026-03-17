

This project visualizes how much water can be trapped between blocks of varying heights

The amount of water trapped at any index `i` is determined by:
`water[i] = min(max_left[i], max_right[i]) - height[i]`

- `max_left[i]` is the maximum height to the left of `i`.
- `max_right[i]` is the maximum height to the right of `i`.

The total trapped water is the sum of `water[i]` for all indices.

