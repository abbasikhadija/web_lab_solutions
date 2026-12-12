// Homework Task 2 — three steps, ALL state in the parent, validate before Next.
// The step components only receive data and a change handler as props.
import { useState } from "react";

function StepOne({ data, onChange }) {
  return (
    <>
      <h3>Step 1 — Personal</h3>
      <label>Name <input name="name" value={data.name} onChange={onChange} /></label>
    </>
  );
}

function StepTwo({ data, onChange }) {
  return (
    <>
      <h3>Step 2 — Contact</h3>
      <label>Email <input name="email" type="email" value={data.email} onChange={onChange} /></label>
    </>
  );
}

function StepThree({ data, onChange }) {
  return (
    <>
      <h3>Step 3 — Course</h3>
      <label>
        Track
        <select name="track" value={data.track} onChange={onChange}>
          <option value="">Choose one</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
        </select>
      </label>
    </>
  );
}

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", email: "", track: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  // Returns an error message for the current step, or "" if it is valid
  function validate() {
    if (step === 1 && !data.name.trim()) return "Name is required";
    if (step === 2 && !data.email.includes("@")) return "Enter a valid email";
    if (step === 3 && !data.track) return "Pick a track";
    return "";
  }

  function handleNext() {
    const message = validate();
    setError(message);
    if (message) return; // stay on this step
    if (step < 3) setStep(step + 1);
    else setSubmitted(true);
  }

  if (submitted) {
    return <p className="success">Done! {data.name} ({data.email}) joined {data.track}.</p>;
  }

  return (
    <div>
      <h2>Multi-step form (step {step} of 3)</h2>
      {step === 1 && <StepOne data={data} onChange={handleChange} />}
      {step === 2 && <StepTwo data={data} onChange={handleChange} />}
      {step === 3 && <StepThree data={data} onChange={handleChange} />}
      {error && <p className="error">{error}</p>}
      <div>
        <button type="button" disabled={step === 1} onClick={() => setStep(step - 1)}>Back</button>
        <button type="button" onClick={handleNext}>{step === 3 ? "Submit" : "Next"}</button>
      </div>
    </div>
  );
}

export default MultiStepForm;
