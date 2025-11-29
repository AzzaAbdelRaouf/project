
import * as zod from 'zod';

export const LoginSchema=zod.object({
  
  email: zod.email("Invalid email format"),
  password:zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Minimum eight characters, at least one uppercase letter, one lowercase letter and one number:"),
 
})
