import request from "supertest"
import { describe, it, expect, afterEach } from "vitest"
import { cleanUpDb } from "./setup/dbHelpers"
import { app } from "../src/server"
import { hashPassword } from "../src/utils/hashPassword"


describe('Authentication test', () => {

    afterEach(async () => {
        await cleanUpDb()
    })


    describe('POST /api/auth/register', () => {


        it('should be return newUser and 201 status', async () => {
            const hashedPassword = await hashPassword("test1234")
            const defaultData = {
                email: `test-${Date.now()}@gmail.com`,
                username: `test-user-${Date.now()}`,
                password: hashedPassword,
                firstName: "test",
                lastName: "user",
            }
            const result = await request(app).post('/api/auth/register').send(defaultData)

            expect(result.status).toBe(201);
            expect(result.body).toHaveProperty('token')
            expect(result.body).toHaveProperty('user')
            expect(result.body.user).not.toHaveProperty('password')

        })

    })

    describe('POST /api/auth/login', () => {
        it("should log in with true credentials", async () => {
            const defaultData = {
                email: `test-${Date.now()}@gmail.com`,
                username: `test-user-${Date.now()}`,
                password: "test1234",
                firstName: "test",
                lastName: "user",
            }

            const loginData = {
                email:defaultData.email,
                password:defaultData.password
            }

            await request(app).post("/api/auth/register").send(defaultData)
            const result = await request(app).post("/api/auth/login").send(loginData)

            expect(result.status).toBe(200)
            expect(result.body).toHaveProperty('token')
            expect(result.body).toHaveProperty('user')
            expect(result.body.user).not.toHaveProperty('password')
        })
    })
})