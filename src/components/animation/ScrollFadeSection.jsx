import React from 'react';

/**
 * ScrollFadeSection
 *
 * Semantic full-width section wrapper built with `w-full max-w-full overflow-x-clip`
 * to prevent horizontal overflow while keeping section backgrounds and text at full contrast.
 */
export default function ScrollFadeSection({
  children,
  className = '',
  as = 'section',
  id,
  style = {}
}) {
  const Component = as;

  return (
    <Component
      id={id}
      className={`w-full max-w-full overflow-x-clip ${className}`}
      style={style}
    >
      {children}
    </Component>
  );
}
