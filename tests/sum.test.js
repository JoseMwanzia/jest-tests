const { sum, myData, drinkAll, anotherDrink, drinks, drinkFlavor, getCat, Cat, randocall, assertionCall, fetchData } = require('../sum')

describe('Tests suites', () => {

    const flavor = ["beer", "juice"]

    test('adds 1 + 2 equal to 3', () => {
        expect(sum(1, 2)).toBe(3)
    })

    test('object assignment', () => {
        expect(myData).toEqual({ 'one': 1, 'two': 2 })
    })

    test('callback function to have been called', () => {
        const callback = jest.fn()
        const flavor = ["beer", "juice"]

        drinkAll(callback, flavor)
        expect(callback).toHaveBeenCalled()
    })

    test('drinks returned', () => {
        const drink = jest.fn(() => true)

        drinkAll(drink, flavor)
        expect(drink).toHaveReturned()
    })

    test('anotherDrink to return with value', () => {
        const beverage1 = { name: 'La Croix (Lemon)' }
        const beverage2 = { name: 'La Croix (Orange)' }

        const drink = jest.fn((beverage) => beverage.name)
        drink(beverage1)
        drink(beverage2)

        // expect(anotherDrink()).toBeNull()
    })


})

const houseForSale = {
    bath: true,
    bedrooms: 4,
    kitchen: {
        amenities: ['oven', 'stove', 'washer'],
        area: 20,
        wallColor: 'white',
    },
};
const desiredHouse = {
    bath: true,
    kitchen: {
        amenities: ['oven', 'stove', 'washer'],
        wallColor: 'white'
    },
};

describe('test Throw error', () => {
    function drinkOctopus() {
        drinkFlavor('Octopus')
    }

    test("throw octopus error", () => {
        expect(drinkOctopus).toThrow('yuck')
    })

    test("randocall calls it callback with an instance of its class", () => {
        const mock = jest.fn();
        getCat(mock)
        expect(mock).toHaveBeenCalledWith(expect.any(Cat))
    })

    test('randocall calls its callback with a number', () => {
        const mock = jest.fn()
        randocall(mock)
        expect(mock).toHaveBeenCalledWith(expect.any(Number))
    })

    const expected = ["Alice", "Bob"]
    it("matches even if received contains additional elements", () => {
        expect(["Alice", "Bob", "Charles"]).toEqual(expect.arrayContaining(expected))
    })

    test('all elements in an array are strings', () => {
        expect(['bananas', 'mangoes', 'carrots']).toEqual(expect.arrayOf(expect.any(String)))
    })

    test('all elements of an array to be numbers', () => {
        expect([1, 2, 3, 4, 5, 6]).toEqual(expect.arrayOf(expect.any(Number)))
    })

    test('an array of objects with specific properties', () => {
        expect([
            { id: 1, name: "Alice" },
            { id: 2, name: "Bob" }
        ]).toEqual(expect.arrayOf(expect.objectContaining({
            id: expect.any(Number), name: expect.any(String)
        })))
    })

    test('string matching', () => {
        const expected = 'Greeting, program!'

        expect('Greeting, program!').toEqual(expect.stringContaining(expected))
    })
})

describe('stringMatching in arrayContaining', () => {

    const expected = [
        expect.stringMatching(/^Alic/),
        expect.stringMatching(/^[BR]ob/)
    ]

    it('matches even if received contains additional elements', () => {
        expect(['Alice', 'Roberto', 'Evelina']).toEqual(expect.arrayContaining(expected))
    })

    it('does not match any of the received elements', () => {
        expect(['Dan', 'Bob']).not.toEqual(expect.arrayContaining(expected))
    })
})

describe('Assertions count', () => {
    test('two assertions are called', () => {
        expect.assertions(2);

        function callback1(myData) {
            expect(myData).toBeTruthy()
        }

        function callback2(myData) {
            expect(myData).toBeTruthy()
        }

        assertionCall(callback1, callback2)
    })

})

describe('Asyncronous code', () => {

    test('the data is top rated movies', async () => {
        expect.assertions(1);

        await fetchData().then(data => data.json()).then(json => {
            expect(json).toEqual(expect.objectContaining({
                page: expect.any(Number),
                results: expect.arrayOf(expect.anything()),
                total_pages: expect.any(Number),
                total_results: expect.any(Number)
            }))
        })
    })

    test('with one assertion', async () => {
        expect.assertions(1)

        try {
            await fetchData().then(data => data.json()).then(json => {
                expect(json).toEqual(expect.objectContaining({
                    page: expect.any(Number),
                    results: expect.arrayOf(expect.anything()),
                    total_pages: expect.any(Number),
                    total_results: expect.any(Number)
                }))
            })
        } catch (error) {
            expect(error).toMatch('error')
        }
    })
})

//  SETUP AND TEARDOWN

describe('Order of execution', () => {
    beforeEach(() => console.log('connection setup'))
    beforeEach(() => console.log('database setup'))

    afterEach(() => console.log('database teardown'))
    afterEach(() => console.log('connection teardown'))

    test('test 1', () => console.log('test 1'))

    describe('Extra', () => {
        beforeEach(() => console.log('extra database setup'))
        afterEach(() => console.log('extra database terdown'))

        test('test 2', () => console.log('test 2'))
    })
})