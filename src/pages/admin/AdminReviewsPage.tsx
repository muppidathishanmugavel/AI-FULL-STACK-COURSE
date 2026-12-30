import { Check, EyeOff, Star, X } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button, Card } from '../../components/common/UIPrimitives';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { customerService } from '../../services/customerService';
import type { Review, ReviewStatus } from '../../types';
import { formatISTDate } from '../../utils/format';

export function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(() => customerService.getReviews());

  const handleStatus = (id: string, status: ReviewStatus) => {
    setReviews(customerService.updateReviewStatus(id, status));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <Badge variant="amber">Sample / Demo Reviews</Badge>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172033]">
            Review Management ({reviews.length})
          </h1>
        </div>

        <div className="space-y-4">
          {reviews.map((rev) => (
            <Card key={rev.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-[#172033]">
                    {rev.productTitle}
                  </span>
                  <Badge
                    variant={
                      rev.status === 'approved'
                        ? 'emerald'
                        : rev.status === 'rejected'
                          ? 'rose'
                          : rev.status === 'hidden'
                            ? 'slate'
                            : 'amber'
                    }
                  >
                    {rev.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#172033]">{rev.customerName}</span>
                  <span>• {rev.customerCity}</span>
                  <span>• {formatISTDate(rev.createdAt)}</span>
                  <span className="inline-flex items-center gap-0.5 text-amber-500 font-bold">
                    <Star className="h-3.5 w-3.5 fill-current" /> {rev.rating}
                  </span>
                </div>

                <p className="text-sm text-[#172033]">{rev.comment}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="emerald"
                  onClick={() => handleStatus(rev.id, 'approved')}
                >
                  <Check className="h-3.5 w-3.5" /> Approve
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleStatus(rev.id, 'hidden')}
                >
                  <EyeOff className="h-3.5 w-3.5" /> Hide
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleStatus(rev.id, 'rejected')}
                >
                  <X className="h-3.5 w-3.5" /> Reject
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
