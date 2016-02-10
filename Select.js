/**
 * Select: label + <select> + error text.
 * 2016, React 15.3, class component.
 */
import React from "react";
import classNames from "classnames";

export default class Select extends React.Component {
  static defaultProps = {
    options: [],
    value: "",
    onChange: function () {},
    error: null,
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
        <label className="rf-label">{p.label}</label>
        <select
          name={p.name}
          className="rf-select"
          value={p.value}
          onChange={this._onChange.bind(this)}
        >
          {p.options.map(function (o, i) {
            return (
              <option key={i} value={o}>
                {o}
              </option>
            );
          })}
        </select>
        {p.error ? (
          <span className="rf-error">{p.error}</span>
        ) : null}
      </div>
    );
  }
}
