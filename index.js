const { historyanHisteriaSolution } = require("./historyanHisteriaSolution")


const main = () => {
    const solution = new historyanHisteriaSolution()

    solution.setup_lists("./input")
    solution.sort_lists()
    solution.get_distance()
}
