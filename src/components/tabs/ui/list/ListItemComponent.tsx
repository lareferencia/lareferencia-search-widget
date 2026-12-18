import { Box, Text } from "@chakra-ui/react";
import { FacetItem } from "../../../../interfaces/api-response";

const capitalizeFirstLetter = (s: string) =>
  s.charAt(0).toUpperCase() + s.slice(1);

interface ListItemComponentProps {
  item: FacetItem;
  maxCount: number;
}

export const ListItemComponent = ({ item, maxCount }: ListItemComponentProps) => {
  const pct = maxCount > 0 ? (item.count / maxCount) * 100 : 0;
  const label = item.translated || item.value;

  return (
    <Box as="li" listStyleType="none" py="2px">
      {/* Label + count */}
      <Box display="flex" justifyContent="space-between" alignItems="baseline" mb="3px">
        <Text fontSize="16px" fontWeight="600" color="rgba(255,255,255,0.75)" noOfLines={1}>
          {capitalizeFirstLetter(label)}
        </Text>
        <Text fontSize="15px" fontWeight="600" color="rgba(255,255,255,0.50)" ml={2} flexShrink={0}>
          {item.count.toLocaleString()}
        </Text>
      </Box>

      {/* Progress bar */}
      <Box h="2px" bg="rgba(255,255,255,0.08)" borderRadius="full" overflow="hidden">
        <Box
          h="100%"
          w={`${pct}%`}
          bg="rgba(118,191,190,0.8)"
          borderRadius="full"
          transition="width 0.6s ease"
        />
      </Box>
    </Box>
  );
};
