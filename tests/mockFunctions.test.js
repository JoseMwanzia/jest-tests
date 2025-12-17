// Mock functions allow you to test the links between code by erasing the actual implementation of a function, capturing calls to the function (and the parameters passed in those calls), capturing instances of constructor functions when instantiated with new, and allowing test-time configuration of return values.

const { forEach, Users, foo, bar } = require("../sum")
const axios = require('axios')

// MOCK FUNCTIONS

jest.mock('axios')

describe('Using a mock function', () => {
    const mockCallback = jest.fn(x => 42 + x)

    test('test the mock function', () => {
        forEach([9, 3], mockCallback)

        // The mock function was called twice
        expect(mockCallback.mock.calls).toHaveLength(2)

        // The first argument of the first call to the function was 9
        expect(mockCallback.mock.calls[0][0]).toBe(9)

        // The first argument of the second call to the function was 3
        expect(mockCallback.mock.calls[1][0]).toBe(3)

        expect(mockCallback.mock.calls[1]).toStrictEqual([3])
        expect(mockCallback.mock.results[0].value).toBe(51)
    })

    test('mock properties with .mock()', () => {
        const mockFn = jest.fn()
        const element = new mockFn()

        expect(mockFn.mock.instances.length).toBe(1)
        expect(mockFn.mock.contexts[0]).toBe(element)
    })

    test('mock return values', () => {
        const filterTestFn = jest.fn()

        filterTestFn.mockReturnValueOnce(true).mockReturnValueOnce(false)
        const result = [4, 7].filter((num) => filterTestFn(num))

        // console.log(filterTestFn.mock.results)

        expect(filterTestFn).toHaveReturnedWith(expect.any(Boolean))
    })


    test('mocking axios modules', () => {
        // jest.mock('axios')
        const users = { message: expect.objectContaining({ key: expect.anything() }), status: expect.any(String) }
        const data = { data: users }

        axios.get.mockResolvedValue(data)
        return Users.all().then(data => expect(data).toEqual(users))
    })


    jest.mock('../sum', () => {
        const originalModule = jest.requireActual('../sum')

        // Mock the default export and named export
        return {
            __esmodule: true,
            ...originalModule,
            default: jest.mock(() => 'Mocked baz'),
            foo: 'mocked foo',
        }
    })

    test('mocking partials - should do a partial mock', () => {
        // expect(defaultExport).toBe('Mocked baz')
        // expect(defaultExport).toHaveBeenCalled()

        expect(bar()).toBe('bar')
        // expect(foo).toBe('mocked foo')
    })
})