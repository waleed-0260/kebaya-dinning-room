import type { Metadata } from "next";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DishCard } from "@/components/dish-card";
import { MenuStickyBar } from "@/components/menu-sticky-bar";
import { menu, menuCategories } from "@/data/menu";

export const metadata: Metadata = {
  title: "Menu — Kebaya Dining Room",
};

export default function MenuPage() {
  return (
    <div className="pb-20 md:pb-0">
      <section className="bg-muted/40 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-2xl px-6">
          <p className="eyebrow justify-center">The Menu</p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl">The Menu</h1>
          <p className="mt-3 text-muted-foreground">
            A modern expression of Classic Straits and Nyonya cuisine.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Tabs defaultValue={menuCategories[0]}>
          <TabsList className="mx-auto flex h-auto w-full max-w-full flex-wrap justify-center gap-2 bg-transparent p-0">
            {menuCategories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="rounded-full border border-blush/30 px-4 py-2 text-xs tracking-wide uppercase data-active:border-primary data-active:bg-primary data-active:text-primary-foreground"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category} value={category} className="mt-10">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {menu
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <DishCard key={item.id} item={item} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <MenuStickyBar />
    </div>
  );
}
