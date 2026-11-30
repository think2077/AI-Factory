"use client";

import { CategoryIcon } from "@/components/icons";
import { selectCategory } from "@/lib/ui-events";
import type { Category } from "@/lib/types";

export function CategoryStrip({
  categories,
  counts,
}: {
  categories: Category[];
  counts: Record<string, number>;
}) {
  return (
    <section className="category-strip" id="categories">
      <div className="container category-grid">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="category-card"
            onClick={() => selectCategory(category.slug)}
          >
            <span className="category-icon" aria-hidden="true">
              <CategoryIcon name={category.icon} />
            </span>
            <span>
              <strong>{category.name}</strong>
              <small>{category.description}</small>
            </span>
            {counts[category.slug] ? (
              <span className="category-count" aria-hidden="true">
                {counts[category.slug]}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
}
