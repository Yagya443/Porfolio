import { useApp } from '../ctx.js';
import { EMAIL, LINKS } from '../data.js';
import { Rv, Ext } from '../ui.jsx';

export default function Contact() {
  const { copyEmail } = useApp();
  return (
    <section id="contact">
      <Rv as="h2">Let’s build something.</Rv>
      <Rv as="p" className="sub" style={{ margin: 'auto' }}>
        Open to internships and projects. I reply fast.
      </Rv>
      <a className="mail" href={'mailto:' + EMAIL} onClick={copyEmail}>
        {EMAIL}
      </a>
      <div className="soc">
        <Ext href={LINKS.linkedin}>LinkedIn</Ext>
        <Ext href={LINKS.github}>GitHub</Ext>
        <Ext href={LINKS.leetcode}>LeetCode</Ext>
        <Ext href={LINKS.certs}>Certificates</Ext>
      </div>
    </section>
  );
}
