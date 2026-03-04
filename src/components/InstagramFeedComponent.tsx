import { Instagram, ExternalLink } from 'lucide-react';

interface InstagramPost {
  id: string;
  caption?: string;
  media_type: string;
  media_url: string;
  permalink: string;
  thumbnail_url?: string;
  timestamp: string;
}

interface InstagramFeedProps {
  feed: InstagramPost[];
  error: string | null;
  instagramLink:string
}

export function InstagramFeedComponent({ feed, error, instagramLink }: InstagramFeedProps) {
  return (
    <section id='instagram-feed' className='py-20 bg-emerald-50/30'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col items-center mb-12 text-center'>
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4'>
            <Instagram size={16} />
            <span>SÍGUENOS EN INSTAGRAM</span>
          </div>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>
            Momentos Eureka ✨
          </h2>
          <p className='text-gray-600 max-w-2xl'>
            Descubre nuestras ofertas diarias, eventos especiales y todo lo que
            sucede en tu supermercado favorito.
          </p>
        </div>

        {error ? (
          <div className='bg-red-50 text-red-600 p-8 rounded-2xl text-center'>
            <p>{error}</p>
          </div>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
            {feed.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target='_blank'
                rel='noopener noreferrer'
                className='group relative aspect-square overflow-hidden rounded-2xl bg-gray-200'
                style={{ boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.1)' }}
              >
                <img
                  src={
                    post.media_type === 'VIDEO'
                      ? post.thumbnail_url
                      : post.media_url
                  }
                  alt={post.caption || 'Instagram post'}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                  loading='lazy'
                />

                {/* Overlay */}
                <div className='absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4'>
                  <div className='text-white text-center'>
                    <ExternalLink
                      size={24}
                      className='mx-auto mb-2 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300'
                    />
                    <p className='text-xs line-clamp-3 font-light leading-relaxed'>
                      {post.caption || 'Ver en Instagram'}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        <div className='mt-12 text-center'>
          <a
            href={instagramLink}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-emerald-200/50'
          >
            Ir a nuestro perfil
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
