import { useAllPrismicDocumentsByType } from '@prismicio/react';
import type { Event } from '../@types';
import { Body, EventCard, EventCardSkeleton, UIError } from '../components';

export function AnnualLectures() {
  const [events, { state, error }] = useAllPrismicDocumentsByType<Event>(
    'event',
    {
      graphQuery: `{
        event {
          ...eventFields

          speakers {
            speaker {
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

  const lectures = events?.filter(
    (event) => event.data.type === 'annual lecture',
  );

  const upcomingLectures = lectures
    ?.filter(
      ({ data }) =>
        new Date(data?.['end-date'] || data?.['start-date']) > new Date(),
    )
    .sort((a, b) =>
      new Date(a.data['start-date']) < new Date(b.data['start-date']) ? 1 : -1,
    );

  const pastLectures = lectures
    ?.filter(
      ({ data }) =>
        new Date(data?.['end-date'] || data?.['start-date']) < new Date(),
    )
    .sort((a, b) =>
      new Date(a.data['start-date']) < new Date(b.data['start-date']) ? 1 : -1,
    );

  const conferences = events
    ?.filter((event) => event.data.type === 'conference')
    .sort((a, b) =>
      new Date(a.data['start-date']) < new Date(b.data['start-date']) ? 1 : -1,
    );

  const eventProps = { loading, error };

  return (
    <>
      <Body>
        <Body.PageTitle>Annual Lectures</Body.PageTitle>

        {loading && (
          <div className='flex gap-8'>
            <EventCardSkeleton />
            <EventCardSkeleton />
          </div>
        )}
        {error && <UIError error={error} />}

        {upcomingLectures && upcomingLectures.length > 0 && (
          <>
            <Body.H1>Upcoming Annual Lectures</Body.H1>
            <Body.Section className='grid md:grid-cols-2 xl:grid-cols-3 gap-8'>
              {upcomingLectures.map((lecture) => (
                <EventCard {...eventProps} key={lecture.uid} event={lecture} />
              ))}
            </Body.Section>
          </>
        )}

        <Body.H1>Past Annual Lectures</Body.H1>
        <Body.Section className='grid md:grid-cols-2 xl:grid-cols-3 gap-8'>
          {pastLectures?.map((lecture) => (
            <EventCard {...eventProps} key={lecture.uid} event={lecture} />
          ))}
        </Body.Section>

        <Body.PageTitle>Other Academic Events</Body.PageTitle>

        <Body.Section className='grid md:grid-cols-2 xl:grid-cols-3 gap-8'>
          {conferences?.map((conference) => (
            <EventCard {...eventProps} key={conference.uid} event={conference} />
          ))}
        </Body.Section>
      </Body>
    </>
  );
}
