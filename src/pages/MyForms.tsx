import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function MyForms() {
  const forms = useSelector((state: RootState) => state.form?.forms ?? []);
  return (
    <div>
      <h2>My Forms</h2>
      <p>Saved forms count: {forms.length}</p>
    </div>
  );
}