type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Anchor that always opens in a new tab safely. */
export function ExternalLink({ children, ...rest }: Props) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}
