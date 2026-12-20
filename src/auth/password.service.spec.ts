import { describe,it,expect } from "vitest";
import { PasswordService } from "./password.service.js";

describe('PasswordService',()=>{
  const service= new PasswordService()
   it('should hash and verify a password', async () => {

    const password = 'Sunny@12345';

    const hashedPassword = await service.hashPassword(password);

    expect(hashedPassword).not.toBe(password);

    const isValid = await service.verifyHash(
      hashedPassword,
      password
    );

    expect(isValid).toBe(true);
  });
  it('it should return false when password is wrong',async()=>{
      const hashedPassword= await service.hashPassword('sunny@12345')
    const isValid = await service.verifyHash(hashedPassword,'123342')
    expect(isValid).toBe(false)
  })
})