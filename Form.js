/**
 * Form: collects child field values, validates
 * `required`, calls onSubmit(values).
 * 2016: values live in Form state; fields are
 * controlled.
 */
import React from "react";

export default class Form extends React.Component {
  constructor(props) {
    super(props);
    this.state = { values: {}, errors: {} };
  }

  setField(name, value) {
    this.setState(function (s) {
      var values = {};
      for (var k in s.values) values[k] = s.values[k];
      values[name] = value;
      return { values: values, errors: {} };
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    var values = this.state.values;
    var errors = {};
    React.Children.forEach(this.props.children, function (c) {
      if (!c) return;
      if (c.props.required &&
          !String(values[c.props.name] || "")
            .trim()) {
        errors[c.props.name] = "required";
      }
    });
    this.setState({ errors: errors });
    if (Object.keys(errors).length === 0) {
      this.props.onSubmit(values);
    }
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit.bind(this)}>
        {React.Children.map(this.props.children, function (
          c,
          i
        ) {
          if (!c) return c;
          var name = c.props.name;
          return React.cloneElement(c, {
            key: i,
            value:
              name in this.state.values
                ? this.state.values[name]
                : c.props.value,
            error: this.state.errors[name] || c.props.error,
            onChange: this.setField.bind(this),
          });
        }.bind(this))}
      </form>
    );
  }
}
