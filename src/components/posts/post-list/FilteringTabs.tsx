import { Tab, Tabs } from "@mui/material";

import StickyBar from "@/components/common/StickyBar";
import { useAuth } from "@/contexts/AuthProvider";
import type { PostSort } from "@/types/post";

type FilteringTabsProps = {
  sort: PostSort;
  setFilter: (newFilter: PostSort) => void;
};

export default function FilteringTabs({ sort, setFilter }: FilteringTabsProps) {
  const { user } = useAuth();

  return (
    <StickyBar hideOnScroll>
      <Tabs value={sort} onChange={(_, v) => setFilter(v)} aria-label="Sort">
        <Tab label="Recent" value="recent" />
        <Tab label="Top" value="top" />
        {!!user && <Tab label="Following" value="following" />}
      </Tabs>
    </StickyBar>
  );
}
