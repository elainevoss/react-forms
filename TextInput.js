/**
 * TextInput: label + input + error text.
 * 2016, React 15.3.
 */
import React from "react";
import classNames from "classnames";

export default class TextInput extends React.Component {
  static defaultProps = {
    type: "text",
    value: "",
    onChange: function () {},
    error: null,
    required: false,
  };

  _onChange(e) {
    this.props.onChange(this.props.name, e.target.value);
  }

  render() {
    var p = this.props;
    return (
      <div
        className={classNames("rf-field", {
          "rf-field--error": p.error,
        })}
      >
        <label className="rf-label">
          {p.label}
          {p.required ? (
            <span className="rf-req"> *</span>
          ) : null}
        </label>
        <input
          name={p.name}
          type={p.type}
          className="rf-input"
          value={p.value}
          onChange={this._onChange.bind(this)}
        />
        {p.error ? (
          <span className="rf-error">{p.error}</span>
        ) : null}
      </div>
    );
  }
}
