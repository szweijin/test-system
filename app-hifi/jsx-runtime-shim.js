// jsx-runtime shim mapped to UMD-global React, for esm.sh packages compiled
// against the automatic JSX runtime.
const React = window.React;
export const Fragment = React.Fragment;
export function jsx(type, props, key) {
  return key === undefined ? React.createElement(type, props)
                           : React.createElement(type, { ...props, key });
}
export const jsxs = jsx;
export const jsxDEV = jsx;
