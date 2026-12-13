import { useState } from "react";
import Cards from "../components/Cards";
import Form from "../components/Form";

export default function Artisan({ homecards }) {
  const [openForm, setOpenForm] = useState(false);

  return (
    <>
      <Cards homecards={homecards} setOpenForm={setOpenForm} />
      {openForm && <div className="overlay"></div>}
      {openForm && <Form />}
    </>
  );
}
