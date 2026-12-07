import { useState, useSyncExternalStore } from 'react';
import Cookies from 'js-cookie';
import { Link } from 'gatsby';

import { Container, Centred, Button } from './styles';

const COOKIE_NAME = 'cookie-policy';

const subscribe = () => () => {};
const getSnapshot = () => Cookies.get(COOKIE_NAME) === 'true';
// Cookies can't be read during the static build, so render nothing on the
// server; the browser then shows the notice if it hasn't been accepted.
const getServerSnapshot = () => true;

const CookiePolicy = () => {
  const hasCookie = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [isAccepted, setAccepted] = useState(false);

  const handleAccept = () => {
    Cookies.set(COOKIE_NAME, 'true', { expires: 365, sameSite: 'lax' });
    setAccepted(true);
  };

  if (hasCookie || isAccepted) {
    return null;
  }

  return (
    <Container role="region" aria-label="Cookie notice">
      <Centred>
        This website uses cookies to improve your experience. For more
        information read our&nbsp;
        <Link to="/privacy/">privacy policy</Link>
        &nbsp;&nbsp;
        <Button type="button" onClick={handleAccept}>
          Accept
        </Button>
      </Centred>
    </Container>
  );
};

export default CookiePolicy;
