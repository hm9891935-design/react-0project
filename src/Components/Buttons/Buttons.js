import './Buttons.css';

const PrimaryButton = (props) => {
  return (
    <div>
      {props.children}
    </div>
  );
};

const SecondaryButton = (props) => {
  return (
    <div>
      {props.children}
    </div>
  );
};

export default PrimaryButton;
export { SecondaryButton };