import styled from "styled-components";

const Wrapper = styled.div`
  button {
    margin: 0.5rem;
  }
`;

type MoveButtonProps = {
  label: string;
  onClick: () => void;
  children: string;
};

const MoveButton = ({ label, onClick, children }: MoveButtonProps) => (
  <button type="button" className="thud-button" aria-label={label} onClick={onClick}>
    {children}
  </button>
);

type NavigatorProps = {
  navigate: (direction: string) => void;
};

export const Navigator = ({ navigate }: NavigatorProps) => {
  return (
    <Wrapper>
      <legend>Navigate</legend>
      <p>Or use WASD keys to move</p>
      <MoveButton label="Move up" onClick={() => navigate("north")}>
        ↑
      </MoveButton>
      <br />
      <MoveButton label="Move left" onClick={() => navigate("west")}>
        ←
      </MoveButton>{" "}
      <MoveButton label="Move right" onClick={() => navigate("east")}>
        →
      </MoveButton>
      <br />
      <MoveButton label="Move down" onClick={() => navigate("south")}>
        ↓
      </MoveButton>
    </Wrapper>
  );
};
