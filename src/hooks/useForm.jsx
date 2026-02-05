/**
 * All Custom Hooks(All hooks in general) need to start with the
 * "use" prefix. Followed by what it actually does/handle/takes care off
 */

import { useState } from "react";

const useForm = (initialData) => {
  const [inputValues, setInputValues] = useState(initialData);
  const [inputErrors, setInputErrors] = useState(initialData);

  function handleChange(event) {
    const { name, value, validity, validationMessage } = event.target;
    if (!validity.valid) {
      // only runs when there's an error
      setInputErrors({
        ...inputErrors,
        [name]: validationMessage,
      });
    } else {
      setInputErrors({
        ...inputErrors,
        [name]: "",
      });
    }

    setInputValues({ ...inputValues, [name]: value });
  }

  function resetForm() {
    setInputValues(initialData);
  }

  return {
    inputValues,
    handleChange,
    resetForm,
    inputErrors,
  };
};

export default useForm;
