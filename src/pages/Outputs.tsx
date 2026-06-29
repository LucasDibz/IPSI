import { useAllPrismicDocumentsByType } from '@prismicio/react';
import type { Output } from '../@types';
import { Body, OutputsCard } from '../components';

export function Outputs() {
  const [outputs, { state, error }] = useAllPrismicDocumentsByType<Output>(
    'outputs',
    {
      graphQuery: `{
        outputs {
          ...outputsFields

          authors {
            author {
              ...on ipsers {
                name
                image
                url
              }
            }
          }
        }
      }`,
    },
  );

  const loading = state === 'loading';

  const articles = outputs
    ?.filter((output) => output.data.type === 'article')
    .sort((a, b) => (new Date(a.data.date) < new Date(b.data.date) ? 1 : -1));

  return (
    <Body>
      <OutputsCard
        title='Scientific Publications'
        loading={loading}
        outputs={articles}
        error={error}
      />
    </Body>
  );
}
