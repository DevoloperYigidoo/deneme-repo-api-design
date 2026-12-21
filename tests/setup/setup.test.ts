import { describe, test, expect } from "vitest"
import {  createUser } from "./dbHelpers"

describe('Setup test', () => {
    test('should connect to test db', async () => {

        const {newUser,token} = await createUser()

        expect(newUser).toBeDefined()

        
    })
})