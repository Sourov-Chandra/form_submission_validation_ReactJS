import { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [massage, setMassage] = useState("");
  const[error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();

    if(validate()) {
      alert(`Hi ${name}, Thanks for submitting a form.`)
    setName("");
    setEmail("")
    setMassage("")

    }
  }

  const validate = () => {

    const newError = {}

    if(!name.trim() ) newError.name = "Name is required"
    if(!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) newError.email = "Ivalid email! Please correct it."
    if(!massage.trim()) newError.massage = "Massage can't be empty."

    setError(newError);
    return Object.keys(newError).length === 0;
  }

  return (
    <form className="bg-white max-w-md p-8 text-black rounded mx-auto">
      {/* name field */}
      <div>
        <label htmlFor="name" className="block mb-1 font-semibold">
          Name:
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          id="name"
          name="name"
          placeholder="Enter you name"
          className="border w-full md:w-64 p-2"
        />
        {error.name && <p className="text-red-500 italic text-sm mt-1">{error.name}</p>}
      </div>

      {/* email */}
      <div>
        <label htmlFor="email" className="block mb-1 font-semibold">
          Email:
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          id="email"
          name="email"
          placeholder="Enter you email"
          className="border w-full md:w-64 p-2"
        />
        {error.email && <p className="text-red-500 italic text-sm mt-1">{error.email}</p>}
      </div>

      {/* massage */}
      <div>
        <label htmlFor="massage" className="block mb-1 font-semibold">
          Write your massage:
        </label>
        <textarea
          value={massage}
          onChange={(e) => setMassage(e.target.value)}
          rows={5}
          name="massage"
          id="massage"
          placeholder="Enter your massage..."
          className="border w-full md:w-64 p-2"
        ></textarea>
        {error.massage && <p className="text-red-500 italic text-sm mt-1">{error.massage}</p>}
      </div>

      <button
        onClick={handleSubmit}
        type="submit"
        className="bg-blue-500 rounded px-6 py-2 text-white cursor-pointer"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
