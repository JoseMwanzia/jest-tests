 class DisgustinFlavorError extends Error {
    constructor(message) {
        super(message)
        this.name = 'DisgustingFlavorError'
    }
}

module.exports = {DisgustinFlavorError}