import request from "supertest";
import app from "../src/index.js";

let adminToken, userToken, sweetId;

beforeAll(async () => {
  
  await request(app)
    .post("/api/auth/register")
    .send({ email: "admin@example.com", password: "admin123", role: "ADMIN" });
  const adminRes = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@example.com", password: "admin123" });
  adminToken = adminRes.body.token;

 
  await request(app)
    .post("/api/auth/register")
    .send({ email: "user@example.com", password: "user123", role: "USER" });
  const userRes = await request(app)
    .post("/api/auth/login")
    .send({ email: "user@example.com", password: "user123" });
  userToken = userRes.body.token;

 
  const sweetRes = await request(app)
    .post("/api/sweets")
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ name: "Barfi", category: "Traditional", price: 100, quantity: 5 });
  sweetId = sweetRes.body.id;
});

describe("Inventory operations", () => {
  it("should allow user to purchase a sweet", async () => {
    const res = await request(app)
      .post(`/api/inventory/${sweetId}/purchase`)
      .set("Authorization", `Bearer ${userToken}`)
      .send({ qty: 2 });
    expect(res.statusCode).toBe(200);
    expect(res.body.sweet.quantity).toBe(3);
  });

  it("should prevent purchase if insufficient stock", async () => {
    const res = await request(app)
      .post(`/api/inventory/${sweetId}/purchase`)
      .set("Authorization", `Bearer ${userToken}`)
      .send({ qty: 10 });
    expect(res.statusCode).toBe(400);
  });

  it("should allow admin to restock a sweet", async () => {
    const res = await request(app)
      .post(`/api/inventory/${sweetId}/restock`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ qty: 5 });
    expect(res.statusCode).toBe(200);
    expect(res.body.sweet.quantity).toBe(8);
  });
});

