// @ts-check
// The same limits for the race's CSS, where most of the animation is. Values are checked against the CSS grammar, as tsc checks types.
/** @type {import("stylelint").Config} */
export default {
  ignoreDisables: true,
  rules: {
    "at-rule-no-unknown": true,
    "declaration-block-no-duplicate-properties": true,
    "declaration-no-important": true,
    "declaration-property-value-no-unknown": true,
    "keyframe-block-no-duplicate-selectors": true,
    "max-nesting-depth": 2,
    "no-descending-specificity": true,
    "no-duplicate-selectors": true,
    "no-unknown-animations": true,
    "no-unknown-custom-properties": true,
    "property-no-unknown": true,
    "selector-max-compound-selectors": 2,
    "selector-max-id": 0,
    "selector-max-specificity": "0,3,1",
    "selector-max-type": 0,
    "unit-no-unknown": true,
  },
};
