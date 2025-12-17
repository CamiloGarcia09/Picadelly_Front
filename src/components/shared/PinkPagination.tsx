import { Pagination, PaginationItem, styled, Box } from "@mui/material";
import ChevronLeftRounded from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";

interface PinkPaginationProps {
  /** Página que viene del BACKEND (0-based) */
  page: number;
  count: number;
  /** Devuelve la página lista para el BACKEND (0-based) */
  onChange: (page: number) => void;
}

const StyledPagination = styled(Pagination)(() => ({
  "& .MuiPagination-ul": {
    gap: "6px",
  },
}));

const StyledPaginationItem = styled(PaginationItem)(() => ({
  borderRadius: "14px",
  fontWeight: 700,
  color: "#5a2c41",
  background: "rgba(255, 240, 248, 0.95)",
  border: "1px solid rgba(255, 180, 210, 0.45)",
  backdropFilter: "blur(6px)",
  boxShadow: "0 4px 14px rgba(196, 61, 105, 0.08)",
  transition: "all 0.18s ease",

  "&:hover": {
    background: "#ffe0ed",
    color: "#d73371",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(196, 61, 105, 0.18)",
  },

  "&.Mui-selected": {
    background:
      "linear-gradient(135deg, rgba(255, 213, 232, 0.95), rgba(255, 245, 251, 0.9))",
    color: "#d73371",
    border: "1px solid rgba(255, 150, 200, 0.6)",
    boxShadow: "0 6px 18px rgba(196, 61, 105, 0.2)",
  },
}));

export const PinkPagination: React.FC<PinkPaginationProps> = ({
  page,
  count,
  onChange,
}) => {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
      <StyledPagination
        page={page + 1}
        count={count}
        shape="rounded"
        onChange={(_, value) => {
          onChange(value - 1);
        }}
        renderItem={(item) => (
          <StyledPaginationItem
            {...item}
            slots={{
              previous: ChevronLeftRounded,
              next: ChevronRightRounded,
            }}
          />
        )}
      />
    </Box>
  );
};
