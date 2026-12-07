import { useSyncExternalStore } from 'react';
import { Link } from 'gatsby';

import { getConsent, setConsent, subscribeToConsent } from '~/utils/consent';

import { Container, Centred, Buttons, Button } from './styles';

// Consent can't be read during the static build, so render nothing on the
// server; the browser then shows the notice if no choice has been made.
const getServerSnapshot = () => 'pending';

const CookiePolicy = () => {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    getConsent,
    getServerSnapshot,
  );

  if (consent !== 'unset') {
    return null;
  }

  return (
    <Container role="region" aria-label="Cookie notice">
      <Centred>
        <p>
          We&apos;d like to use Google Analytics cookies to understand how
          people use this site. They&apos;re only set if you accept. Read our{' '}
          <Link to="/privacy/">privacy policy</Link> for details.
        </p>
        <Buttons>
          <Button type="button" onClick={() => setConsent(true)}>
            Accept
          </Button>
          <Button type="button" onClick={() => setConsent(false)}>
            Decline
          </Button>
        </Buttons>
      </Centred>
    </Container>
  );
};

export default CookiePolicy;
