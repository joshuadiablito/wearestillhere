import { Link } from 'gatsby';

import Seo from '~/components/Seo';
import { Title } from '~/utils/styles';

const NotFoundPage = () => (
  <>
    <Title>Not found</Title>
    <p>
      Sorry, we couldn&apos;t find that page. Head back to{' '}
      <Link to="/">our project</Link>.
    </p>
  </>
);

export default NotFoundPage;

export const Head = () => <Seo title="404: Not found" />;
