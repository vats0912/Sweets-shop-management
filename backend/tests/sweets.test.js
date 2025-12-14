import request from "supertest";
import app from "../src/index.js";

let adminToken;

beforeAll(async () => {
  // Register + login admin
  await request(app)
    .post("/api/auth/register")
    .send({ email: "admin@example.com", password: "admin123", role: "ADMIN" });

  const res = await request(app)
    .post("/api/auth/login")
    .send({ email: "admin@example.com", password: "admin123" });

  adminToken = res.body.token;
});

describe("Sweets CRUD", () => {
  let sweetId;

  it("should add a new sweet", async () => {
    const res = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ name: "Ladoo", category: "Traditional", price: 50, quantity: 10 });
    expect(res.statusCode).toBe(201);
    sweetId = res.body.id;
  });

  it("should list sweets", async () => {
    const res = await request(app)
      .get("/api/sweets")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("should update a sweet", async () => {
    const res = await request(app)
      .put(`/api/sweets/${sweetId}`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ price: 60, quantity: 20 });
    expect(res.statusCode).toBe(200);
    expect(res.body.price).toBe(60);
  });

  it("should delete a sweet", async () => {
    const res = await request(app)
      .delete(`/api/sweets/${sweetId}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.statusCode).toBe(204);
  });
});