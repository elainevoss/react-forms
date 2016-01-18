react-forms
===========

Form components (2016): uncontrolled inputs + a
`Form` container that collects values on submit.
No forms library — React 15.3, class components.

Components
----------
    Form        collects child fields on submit
    TextInput   label + input + error
    Select      label + select + options
Use
---

    <Form onSubmit={(values) => save(values)}>
      <TextInput name="email" label="Email"
                 type="email" required />
      <Select name="role" label="Role"
              options={["admin", "user"]} />
      <button type="submit">save</button>
    </Form>
