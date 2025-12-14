import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Artist } from '@/lib/types';
import { formatNumber, formatCurrency } from '@/lib/formatters';
import { CheckCircle2, Music, Users } from 'lucide-react';

interface ArtistCardProps {
  artist: Artist;
}

export function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link to={`/artist/${artist.slug}`}>
      <Card className="overflow-hidden hover:border-primary/40 transition-all group cursor-pointer">
        <div
          className="h-32 bg-cover bg-center relative"
          style={{
            backgroundImage: artist.cover_image_url
              ? `url(${artist.cover_image_url})`
              : 'linear-gradient(to br, hsl(var(--primary)), hsl(var(--primary) / 0.6))',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>
        <CardContent className="p-4 -mt-10 relative">
          <div className="flex items-end gap-3 mb-3">
            <div className="relative">
              <div
                className="w-16 h-16 rounded-xl bg-cover bg-center border-4 border-card"
                style={{
                  backgroundImage: artist.image_url ? `url(${artist.image_url})` : undefined,
                  backgroundColor: !artist.image_url ? 'hsl(var(--primary))' : undefined,
                }}
              >
                {!artist.image_url && (
                  <span className="w-full h-full flex items-center justify-center text-2xl font-bold text-primary-foreground">
                    {artist.name[0]}
                  </span>
                )}
              </div>
              {artist.verified && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-foreground font-bold">{artist.name}</h3>
              <Badge variant="secondary" className="text-xs">{artist.genre}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{artist.followers} seguidores</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Music className="w-4 h-4" />
              <span>{artist.tracks_tokenized} músicas</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-muted-foreground text-xs">Total captado</p>
            <p className="text-primary font-bold">{formatCurrency(artist.total_raised)}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
