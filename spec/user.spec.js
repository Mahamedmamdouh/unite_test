const request = require("supertest");
const app = require("..");
const { clearDatabase } = require("../db.connection");

const testAgent = request(app);
describe("user routes", () => {
    afterAll(async ()=>{
      await  clearDatabase()
    })
  let user = { name: "Ali", email: "test@test.com", password: "1234" };

  it("GET /user/ :should respond with users=[]", async () => {
    let res = await testAgent.get("/user/");
    expect(res.body.data).toHaveSize(0);
    expect(res.status).toBe(200);
  });
  it("POST /user/signup :should respond with 201 and the new user", async () => {
    let res = await testAgent.post("/user/signup").send(user);

    expect(res.status).toBe(201);
    expect(res.body.data.email).toEqual(user.email);
    expect(res.body.data.name).toEqual(user.name);
  });
  it("POST /user/login :should respond with token with status=200", async () => {
    let res = await testAgent.post("/user/login").send(user);
    expect(res.status).toBe(200)
    expect(res.body.data).toBeDefined()
  });
  /*Search */

    it("GET /user/search :should return 200 and the correct user when found", async () => {
    const res = await testAgent.get(`/user/search?name=${user.name}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.name).toBe(user.name);
    expect(res.body.data.email).toBe(user.email);
  });

  it("GET /user/search :should return 404 when user not found", async () => {
    const res = await testAgent.get("/user/search?name=NonExistingUser");

    expect(res.status).toBe(404);
    expect(res.body.message).toContain("There is no user with name");
  });

  it("GET /user/:id :should return 200 and correct user data", async () => {
    
    const allUsers = await testAgent.get("/user/");
    const userId = allUsers.body.data[0]._id;

    const res = await testAgent.get(`/user/${userId}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.name).toBe(user.name);
  });

  it("GET /user/:id :should return 404 if user id does not exist", async () => {
    const res = await testAgent.get("/user/615f0b6e5f5f5f5f5f5f5f5f"); 
    expect(res.status).toBe(404);
    expect(res.body.message).toContain("there is no user with id=");
  });


});
