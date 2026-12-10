"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { idleState, type FormState } from "@/lib/form";

/**
 * Runs a server action from a form without React's automatic form reset,
 * so typed values survive a validation error. Optionally clears the form after success.
 */
export function useFormAction(
  action: (prev: FormState, formData: FormData) => Promise<FormState>,
  options: { resetOnSuccess?: boolean } = {},
) {
  const [state, dispatch, pending] = useActionState(action, idleState);
  const formRef = useRef<HTMLFormElement>(null);
  const { resetOnSuccess = false } = options;

  useEffect(() => {
    if (resetOnSuccess && state.ok) formRef.current?.reset();
  }, [state, resetOnSuccess]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  };

  return { state, pending, onSubmit, formRef };
}
