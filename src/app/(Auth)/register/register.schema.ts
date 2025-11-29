
import * as zod from 'zod';

export const RegisterSchema=zod.object({
  name:zod.string().nonempty("Name is required").min(3,"Name must be at least 3 chars ").max(10,("Name must be at most 10 chars ")),
  email: zod.email("Invalid email format"),
  password:zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Minimum eight characters, at least one uppercase letter, one lowercase letter and one number:"),
 rePassword:zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Minimum eight characters, at least one uppercase letter, one lowercase letter and one number:"),
 phone:zod.string().nonempty("Phone is required").regex(/^01[0125][0-9]{8}$/,"Invalid Egyptian phone number"),

}).refine(function(object){
  return object.password===object.rePassword
  
},{path:["rePassword"],error:"Passwords do not match"});
