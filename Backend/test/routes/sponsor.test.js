const request = require('supertest')
const app = require('../../src/app')

describe('GET /api/v1/sponsor',()=>{
    it('should return 200 with sponsors list', async()=>{
        const response = await request(app).get('/api/v1/sponsor') 

        expect(response.status).toBe(200)
    })

})