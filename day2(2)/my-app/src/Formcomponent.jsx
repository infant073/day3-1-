
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Zod Validation Schema
const studentSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Enter a valid email"),
  age: z.coerce.number().min(1, "Age must be a valid number"),
  password: z.string().min(8, "Password must be minimum 8 characters"),
});

function Formcomponent() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      name: "",
      email: "",
      age: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Registration Successful!");
    console.log(data);
  };

  return (
    <div>
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          {...register("name")}
        />
        {errors.name && <p>{errors.name.message}</p>}

        <br />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          {...register("email")}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <br />

        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          {...register("age")}
        />
        {errors.age && <p>{errors.age.message}</p>}

        <br />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          {...register("password")}
        />
        {errors.password && <p>{errors.password.message}</p>}

        <br />

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default Formcomponent;
